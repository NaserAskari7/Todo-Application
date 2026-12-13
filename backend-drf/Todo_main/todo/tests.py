from django.contrib.auth.models import User
from rest_framework import status
from rest_framework.test import APITestCase

from .models import CompletedTodo, PendingTodo, Todo


class TodoApiTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(username="todo-user", password="test-pass-123")
        self.other_user = User.objects.create_user(username="other-user", password="test-pass-123")
        self.client.force_authenticate(self.user)

    def test_create_list_update_status_and_delete_todo(self):
        response = self.client.post(
            "/api/v1/todos/",
            {"title": "First task", "desc": "Do the task", "is_completed": False},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        todo_id = response.data["id"]
        self.assertEqual(response.data["title"], "First task")
        self.assertTrue(PendingTodo.objects.filter(todo_id=todo_id, user=self.user).exists())
        self.assertEqual(self.client.get("/api/v1/todos/").data[0]["id"], todo_id)

        response = self.client.patch(
            f"/api/v1/todos/{todo_id}/",
            {"is_completed": True},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(response.data["is_completed"])
        self.assertTrue(CompletedTodo.objects.filter(todo_id=todo_id, user=self.user).exists())
        self.assertFalse(PendingTodo.objects.filter(todo_id=todo_id).exists())

        response = self.client.delete(f"/api/v1/todos/{todo_id}/")

        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertFalse(Todo.objects.filter(pk=todo_id).exists())

    def test_todo_list_and_detail_are_scoped_to_authenticated_user(self):
        own_todo = Todo.objects.create(title="My task", user=self.user)
        other_todo = Todo.objects.create(title="Private task", user=self.other_user)

        response = self.client.get("/api/v1/todos/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual([todo["id"] for todo in response.data], [own_todo.id])

        response = self.client.get(f"/api/v1/todos/{other_todo.id}/")
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_todo_api_requires_authentication(self):
        self.client.force_authenticate(user=None)
        response = self.client.get("/api/v1/todos/")

        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)
