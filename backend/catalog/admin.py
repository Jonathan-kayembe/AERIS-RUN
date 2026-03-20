from django.contrib import admin

from .models import Product


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("name", "product_type", "price", "quantity", "updated_at")
    search_fields = ("name", "description", "product_type")
