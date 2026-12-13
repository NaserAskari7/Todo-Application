from django.urls import path
from accounts import views as UserViews
from todo.views import TodoDetailView, TodoListCreateView
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    path("register/", UserViews.RegisterView.as_view()),

    path("token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("refresh/", TokenRefreshView.as_view(), name="token_refresh"),

    path("protected-view/", UserViews.ProtectedView.as_view()),
    path("todos/", TodoListCreateView.as_view(), name="todo-list"),
    path("todos/<int:pk>/", TodoDetailView.as_view(), name="todo-detail"),
]
