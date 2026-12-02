import os
import hmac

from django.core.management import call_command
from rest_framework.decorators import api_view, authentication_classes, permission_classes
from rest_framework.permissions import AllowAny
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


@api_view(['POST'])
@authentication_classes([])
@permission_classes([AllowAny])
def import_projects(request):
    expected_token = os.environ.get("PROJECT_IMPORT_TOKEN")

    if not expected_token:
        return Response({"error": "Not found."}, status=404)

    supplied_token = request.headers.get("X-Import-Token", "")

    if not hmac.compare_digest(supplied_token, expected_token):
        return Response({"error": "Forbidden."}, status=403)

    try:
        call_command("loaddata", "projects", verbosity=0)
        return Response({"message": "Project fixture imported successfully."})
    except Exception:
        return Response(
            {"error": "Import failed. Check the deployment logs."},
            status=500
        )