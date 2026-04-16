from decimal import Decimal

from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Order, Product
from .serializers import CreateOrderSerializer, OrderSerializer, ProductSerializer


class ProductListAPIView(APIView):
    def get(self, request):
        products = Product.objects.filter(in_stock=True).order_by("-created_at")
        serializer = ProductSerializer(products, many=True)
        return Response(serializer.data)


class CartSummaryAPIView(APIView):
    def post(self, request):
        items = request.data.get("items", [])
        subtotal = Decimal("0.00")
        details = []

        for item in items:
            product = get_object_or_404(Product, id=item.get("product_id"))
            quantity = int(item.get("quantity", 1))
            line_total = product.price * quantity
            subtotal += line_total
            details.append(
                {
                    "product_id": product.id,
                    "name": product.name,
                    "price": str(product.price),
                    "quantity": quantity,
                    "line_total": str(line_total),
                }
            )

        return Response({"items": details, "subtotal": str(subtotal)})


class OrderCreateAPIView(APIView):
    def post(self, request):
        serializer = CreateOrderSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        order = serializer.save()
        return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)


class OrderDetailAPIView(APIView):
    def get(self, request, order_id):
        order = get_object_or_404(Order, id=order_id)
        serializer = OrderSerializer(order)
        return Response(serializer.data)
