from django.core.management.base import BaseCommand

from store.models import Product


class Command(BaseCommand):
    help = "Seed sample products"

    def handle(self, *args, **options):
        products = [
            {
                "name": "Wireless Headphones",
                "description": "Noise-cancelling Bluetooth headphones.",
                "price": "79.99",
                "image_url": "https://picsum.photos/seed/headphones/400/300",
            },
            {
                "name": "Smart Watch",
                "description": "Fitness tracking with heart-rate monitor.",
                "price": "99.99",
                "image_url": "https://picsum.photos/seed/smartwatch/400/300",
            },
            {
                "name": "Portable Speaker",
                "description": "Compact speaker with deep bass.",
                "price": "49.99",
                "image_url": "https://picsum.photos/seed/speaker/400/300",
            },
            {
                "name": "Gaming Mouse",
                "description": "Ergonomic RGB mouse with adjustable DPI.",
                "price": "34.99",
                "image_url": "https://picsum.photos/seed/mouse/400/300",
            },
            {
                "name": "Mechanical Keyboard",
                "description": "Hot-swappable keys with tactile switches.",
                "price": "69.99",
                "image_url": "https://picsum.photos/seed/keyboard/400/300",
            },
            {
                "name": "Laptop Stand",
                "description": "Aluminum stand for better posture.",
                "price": "29.99",
                "image_url": "https://picsum.photos/seed/stand/400/300",
            },
            {
                "name": "USB-C Hub",
                "description": "7-in-1 hub with HDMI and fast charging.",
                "price": "44.99",
                "image_url": "https://picsum.photos/seed/hub/400/300",
            },
            {
                "name": "Webcam 1080p",
                "description": "Full HD webcam with built-in microphone.",
                "price": "59.99",
                "image_url": "https://picsum.photos/seed/webcam/400/300",
            },
            {
                "name": "Power Bank 20000mAh",
                "description": "High-capacity fast charging power bank.",
                "price": "39.99",
                "image_url": "https://picsum.photos/seed/powerbank/400/300",
            },
        ]

        for data in products:
            Product.objects.update_or_create(name=data["name"], defaults=data)

        self.stdout.write(self.style.SUCCESS(f"{len(products)} sample products seeded."))
