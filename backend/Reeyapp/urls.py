from django.urls import path
from . import views

urlpatterns = [
    path('', views.portfolio_home, name='portfolio-home'),
    path('projects/', views.project_list, name='project-list'),
    path('import-projects/', views.import_projects, name='import-projects'),
]