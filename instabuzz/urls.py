from django.urls import path
from . import views

urlpatterns = [
     
    
     path('', views.home, name='home'),  # Home view
    path('signup/', views.signup, name='signup'),
    path('login/', views.login_view, name='login'),
        path('main/', views.main, name='main'),
        path('profile1/', views.profile1, name='profile1'),
        path('logout/', views.user_logout, name='logout'),
]