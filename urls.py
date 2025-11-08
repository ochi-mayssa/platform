from django.urls import path
from . import views

app_name = 'website_structure'

urlpatterns = [
    path('', views.index, name='index'),
    path('links/', views.link_list, name='link_list'),
    path('urls/', views.url_list, name='url_list'),
    path('sitemaps/', views.sitemap_list, name='sitemap_list'),
]