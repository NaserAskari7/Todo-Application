from django.db import models
from django.contrib.auth.models import User
from django.utils import timezone

class Todo(models.Model):
    title = models.CharField(max_length=50)
    desc = models.TextField(max_length=2000,null=True,blank=True)
    is_completed = models.BooleanField(default=False)
    created_at = models.DateTimeField(default=timezone.now)
    user = models.ForeignKey(User, on_delete=models.CASCADE)

    class Meta:
        ordering = ["-created_at", "-pk"]

    def __str__(self):
        return self.title.title()


class CompletedTodo(models.Model):
    todo = models.OneToOneField(Todo, on_delete=models.CASCADE)
    user = models.ForeignKey(User, on_delete=models.CASCADE)

    def __str__(self):
        return  f"{self.todo.title},by {self.user.username}"
    


class PendingTodo(models.Model):
    todo = models.OneToOneField(Todo, on_delete=models.CASCADE)
    user = models.ForeignKey(User, on_delete=models.CASCADE)

    def __str__(self):
        return  f"{self.todo.title},by {self.user.username}"
# Create your models here.
