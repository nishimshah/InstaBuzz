from django.shortcuts import render

# Create your views here.
from django.contrib import messages
from django.contrib.auth.models import User
from django.shortcuts import redirect, render

from instabuzz.models import sign_up1
from django.contrib.auth import login, authenticate

def home(request):
    return render(request, 'instabuzz/signup.html') 


from django.shortcuts import render, redirect
from django.contrib import messages
from django.contrib.auth.models import User

from django.contrib.auth.models import User
from django.contrib import messages
from django.shortcuts import redirect, render
from instabuzz.models import sign_up1  # if you're still using a custom user model

def signup(request):
    if request.method == "POST":
        username = request.POST.get('username')
        email = request.POST.get('email')
        password = request.POST.get('password')
        confirm_password = request.POST.get('confirm_password')

        # Check if any fields are empty
        if not username or not email or not password:
            messages.error(request, "All fields are required.")
        elif len(password) < 6:
            messages.error(request, "Password must be at least 6 characters long.")
        elif User.objects.filter(username=username).exists():
            messages.error(request, "Username already taken.")
        elif User.objects.filter(email=email).exists():
            messages.error(request, "Email already registered.")
        else:
            try:
                user = User.objects.create_user(username=username, email=email, password=password)
                messages.success(request, "Account created successfully! Please log in.")
                return redirect('login')  # Redirect to login page
            except Exception as e:
                messages.error(request, f"Error: {str(e)}")

    return render(request, 'instabuzz/signup.html')

from django.contrib.auth import login as auth_login,authenticate
from django.shortcuts import render, redirect
from django.contrib import messages

def login_view(request):
    if request.method == "POST":
        username = request.POST.get('username')
        password = request.POST.get('password')

        # Check if fields are empty
        if not username or not password:
            messages.error(request, "Both username and password are required.")
        else:
            user = authenticate(request, username=username, password=password)

            if user is not None:
                auth_login(request, user)
                messages.success(request, "You are logged in!")
                return redirect('main')  
            else:
                messages.error(request, "Invalid username or password.")
    
    return render(request, 'instabuzz/login.html')



def main(request):
        return render(request,'instabuzz/main.html')
def profile1(request):
        return render(request,'instabuzz/profile1.html')
from django.shortcuts import redirect
from django.contrib.auth import logout
from django.contrib import messages

def user_logout(request):
    logout(request)
    return redirect('login')  # Redirect to the login page after logout

