from django.core.management.base import BaseCommand

from catalog.models import Product


class Command(BaseCommand):
    help = "Insere le catalogue AERIS RUN dans SQLite."

    def handle(self, *args, **options):
        products = [
            {
                "name": "AERIS Velocity Pro",
                "description": "Chaussure running ultra-legere pour entrainement quotidien et tempo runs.",
                "product_type": "running-shoes",
                "price": 189.00,
                "quantity": 24,
            },
            {
                "name": "AERIS Night Sprint",
                "description": "Modele stable avec semelle reactive et details reflectifs pour runs de nuit.",
                "product_type": "running-shoes",
                "price": 172.00,
                "quantity": 18,
            },
            {
                "name": "AERIS Horizon Elite",
                "description": "Chaussure premium amorti maximal pour longues distances et recuperation active.",
                "product_type": "running-shoes",
                "price": 209.00,
                "quantity": 12,
            },
            {
                "name": "AERIS Core Tee",
                "description": "T-shirt technique respirant, coupe athletic fit et sechage rapide.",
                "product_type": "apparel",
                "price": 64.00,
                "quantity": 40,
            },
            {
                "name": "AERIS Motion Shorts",
                "description": "Short running 2-en-1 avec doublure confortable et poche zip.",
                "product_type": "apparel",
                "price": 78.00,
                "quantity": 34,
            },
            {
                "name": "AERIS Tempo Jacket",
                "description": "Veste coupe-vent legere avec panneaux respirants pour sessions rapides.",
                "product_type": "apparel",
                "price": 129.00,
                "quantity": 16,
            },
            {
                "name": "AERIS Pulse Hoodie",
                "description": "Hoodie premium post-run, interieur doux et design urbain minimal.",
                "product_type": "streetwear",
                "price": 112.00,
                "quantity": 22,
            },
            {
                "name": "AERIS Urban Jogger",
                "description": "Jogger confortable avec coupe tapered pour la ville et l'apres-training.",
                "product_type": "streetwear",
                "price": 98.00,
                "quantity": 26,
            },
            {
                "name": "AERIS Crewneck Studio",
                "description": "Crewneck epais premium, finition propre, style athleisure.",
                "product_type": "streetwear",
                "price": 95.00,
                "quantity": 20,
            },
            {
                "name": "AERIS Race Cap",
                "description": "Casquette legere anti-transpiration avec visiere courbe.",
                "product_type": "accessories",
                "price": 42.00,
                "quantity": 60,
            },
            {
                "name": "AERIS Performance Socks",
                "description": "Chaussettes techniques compression legere et zones anti-frottement.",
                "product_type": "accessories",
                "price": 24.00,
                "quantity": 80,
            },
            {
                "name": "AERIS Hydration Bottle",
                "description": "Gourde isotherme 600ml pour entrainement et deplacement quotidien.",
                "product_type": "accessories",
                "price": 36.00,
                "quantity": 45,
            },
        ]

        Product.objects.all().delete()
        for item in products:
            Product.objects.create(**item)

        self.stdout.write(
            self.style.SUCCESS(
                f"Seed termine. {len(products)} produits AERIS RUN crees dans la base."
            )
        )
