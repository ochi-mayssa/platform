from django.contrib import admin
from .models import Link, URL, Sitemap, SitemapEntry

@admin.register(Link)
class LinkAdmin(admin.ModelAdmin):
    list_display = ('url', 'title', 'link_type', 'created_at', 'updated_at')
    list_filter = ('link_type', 'created_at', 'updated_at')
    search_fields = ('url', 'title', 'description')

@admin.register(URL)
class URLAdmin(admin.ModelAdmin):
    list_display = ('path', 'title', 'created_at', 'updated_at')
    list_filter = ('created_at', 'updated_at')
    search_fields = ('path', 'title', 'description')

@admin.register(Sitemap)
class SitemapAdmin(admin.ModelAdmin):
    list_display = ('name', 'sitemap_type', 'file_path', 'created_at', 'updated_at')
    list_filter = ('sitemap_type', 'created_at', 'updated_at')
    search_fields = ('name', 'file_path')

@admin.register(SitemapEntry)
class SitemapEntryAdmin(admin.ModelAdmin):
    list_display = ('url', 'sitemap', 'change_frequency', 'priority', 'created_at', 'updated_at')
    list_filter = ('sitemap', 'change_frequency', 'created_at', 'updated_at')
    search_fields = ('url', 'sitemap__name')
