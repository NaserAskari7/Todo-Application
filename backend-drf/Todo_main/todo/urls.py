from django.urls import path
from todo import views

urlpatterns = [
    path('', views.home_view, name='home_url'),

    path('create/', views.create_todo_view, name='create_todo_url'),

    path('todos/<int:todo_id>/', views.todo_view, name='todo_details_url'),

    path('todos/<int:todo_id>/update/', views.update_view, name='update_url'),
    path('todos/<int:todo_id>/delete/', views.delete_todo_view, name='delete_todo_url'),
    path('todos/<int:todo_id>/toggle/', views.toggle_todo_view, name='toggle_todo_url'),

]