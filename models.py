from django.db import models
from django.utils import timezone

class Link(models.Model):
    LINK_TYPES = (
        ('internal', 'Lien Interne'),
        ('external', 'Lien Externe'),
        ('backlink', 'Lien Retour'),
    )
    
    url = models.URLField(max_length=255)
    title = models.CharField(max_length=100)
    description = models.TextField(blank=True, null=True)
    link_type = models.CharField(max_length=20, choices=LINK_TYPES)
    created_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.title

class URL(models.Model):
    path = models.CharField(max_length=255, unique=True)
    title = models.CharField(max_length=100)
    description = models.TextField(blank=True, null=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.path

class Sitemap(models.Model):
    SITEMAP_TYPES = (
        ('xml', 'XML Sitemap'),
        ('video', 'Video Sitemap'),
        ('image', 'Image Sitemap'),
    )
    
    name = models.CharField(max_length=100)
    sitemap_type = models.CharField(max_length=20, choices=SITEMAP_TYPES)
    file_path = models.CharField(max_length=255)
    last_generated = models.DateTimeField(default=timezone.now)
    auto_update = models.BooleanField(default=True)
    created_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.name} ({self.get_sitemap_type_display()})"

class SitemapEntry(models.Model):
    sitemap = models.ForeignKey(Sitemap, on_delete=models.CASCADE, related_name='entries')
    url = models.ForeignKey(URL, on_delete=models.CASCADE)
    priority = models.DecimalField(max_digits=2, decimal_places=1, default=0.5)
    change_frequency = models.CharField(max_length=20, default='monthly', 
                                      choices=(
                                          ('always', 'Always'),
                                          ('hourly', 'Hourly'),
                                          ('daily', 'Daily'),
                                          ('weekly', 'Weekly'),
                                          ('monthly', 'Monthly'),
                                          ('yearly', 'Yearly'),
                                          ('never', 'Never'),
                                      ))
    created_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.url.path} in {self.sitemap.name}"
