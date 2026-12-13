from django.contrib.auth.decorators import login_required
from django.db import transaction
from django.shortcuts import get_object_or_404, redirect, render
from django.views.decorators.http import require_POST
from django.utils.http import url_has_allowed_host_and_scheme
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import CompletedTodo, PendingTodo, Todo
from .serializers import TodoSerializer


class TodoListCreateView(generics.ListCreateAPIView):
    serializer_class = TodoSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Todo.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        with transaction.atomic():
            todo = serializer.save(user=self.request.user)
            _sync_status_record(todo)


class TodoDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = TodoSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Todo.objects.filter(user=self.request.user)

    def perform_update(self, serializer):
        with transaction.atomic():
            todo = serializer.save()
            _sync_status_record(todo)

    def perform_destroy(self, instance):
        with transaction.atomic():
            instance.delete()

@login_required
def home_view(request):
    todos = Todo.objects.filter(user=request.user)
    return render(request, "todo/home.html", {"todos": todos})


@login_required
def create_todo_view(request):
    if request.method == "POST":
        title = request.POST.get("title", "").strip()
        description = request.POST.get("description", "").strip()
        status = request.POST.get("status", "pending")
        if not title:
            return render(
                request,
                "todo/create_todo.html",
                {"error": "A todo title is required."},
            )
        if len(title) > 50 or len(description) > 2000:
            return render(
                request,
                "todo/create_todo.html",
                {"error": "Titles must be 50 characters and descriptions 2000 characters or fewer."},
            )
        if status not in {"pending", "completed"}:
            return render(
                request,
                "todo/create_todo.html",
                {"error": "Choose a valid todo status."},
            )
        with transaction.atomic():
            todo = Todo.objects.create(
                title=title,
                desc=description,
                is_completed=status == "completed",
                user=request.user,
            )
            _sync_status_record(todo)
        return redirect("todo_details_url", todo_id=todo.pk)
    return render(request, "todo/create_todo.html")


@login_required
def todo_view(request, todo_id):
    todo = get_object_or_404(Todo, pk=todo_id, user=request.user)
    return render(request, "todo/todo.html", {"todo": todo})


@login_required
def update_view(request, todo_id):
    todo = get_object_or_404(Todo, pk=todo_id, user=request.user)
    if request.method == "POST":
        title = request.POST.get("title", "").strip()
        description = request.POST.get("description", "").strip()
        status = request.POST.get("status", "pending")
        if not title:
            return render(
                request,
                "todo/update.html",
                {"todo": todo, "error": "A todo title is required."},
            )
        if len(title) > 50 or len(description) > 2000:
            return render(
                request,
                "todo/update.html",
                {"todo": todo, "error": "Titles must be 50 characters and descriptions 2000 characters or fewer."},
            )
        if status not in {"pending", "completed"}:
            return render(
                request,
                "todo/update.html",
                {"todo": todo, "error": "Choose a valid todo status."},
            )
        with transaction.atomic():
            todo.title = title
            todo.desc = description
            todo.is_completed = status == "completed"
            todo.save(update_fields=["title", "desc", "is_completed"])
            _sync_status_record(todo)
        return redirect("todo_details_url", todo_id=todo.pk)
    return render(request, "todo/update.html", {"todo": todo})


@login_required
@require_POST
def delete_todo_view(request, todo_id):
    todo = get_object_or_404(Todo, pk=todo_id, user=request.user)
    with transaction.atomic():
        todo.delete()
    return redirect("home_url")


@login_required
@require_POST
def toggle_todo_view(request, todo_id):
    todo = get_object_or_404(Todo, pk=todo_id, user=request.user)
    with transaction.atomic():
        todo.is_completed = not todo.is_completed
        todo.save(update_fields=["is_completed"])
        _sync_status_record(todo)
    next_url = request.POST.get("next", "")
    if url_has_allowed_host_and_scheme(
        next_url,
        allowed_hosts={request.get_host()},
        require_https=request.is_secure(),
    ):
        return redirect(next_url)
    return redirect("home_url")


def _sync_status_record(todo):
    with transaction.atomic():
        CompletedTodo.objects.filter(todo=todo).delete()
        PendingTodo.objects.filter(todo=todo).delete()
        status_model = CompletedTodo if todo.is_completed else PendingTodo
        status_model.objects.create(todo=todo, user=todo.user)



