from django.urls import path

from .views import CartSummaryAPIView, OrderCreateAPIView, OrderDetailAPIView, ProductListAPIView

urlpatterns = [
    path("products/", ProductListAPIView.as_view(), name="products"),
    path("cart/summary/", CartSummaryAPIView.as_view(), name="cart-summary"),
    path("orders/", OrderCreateAPIView.as_view(), name="create-order"),
    path("orders/<int:order_id>/", OrderDetailAPIView.as_view(), name="order-detail"),
]
