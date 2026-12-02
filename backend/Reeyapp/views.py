from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Project
from .serializers import ProjectSerializer


@api_view(['GET'])
def portfolio_home(request):
    data = {
        "name": "Ojijo Tom",
        "profession": "Software Engineer & Full-Stack Developer",
        "location": "Kisii, Kenya",
        "email": "ojijotom4@gmail.com",
        "message": "Welcome to my portfolio API."
    }

    return Response(data)


@api_view(['GET'])
def project_list(request):
    projects = Project.objects.filter(is_published=True)
    serializer = ProjectSerializer(projects, many=True)
    return Response(serializer.data)