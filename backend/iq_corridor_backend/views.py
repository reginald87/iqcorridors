from django.shortcuts import render
from django.http import HttpResponseNotFound

def custom_404(request, exception):
    """Custom 404 error handler with branded template."""
    return HttpResponseNotFound(render(request, '404.html'))
