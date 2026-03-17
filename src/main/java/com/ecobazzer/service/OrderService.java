package com.ecobazzer.service;

import com.ecobazzer.dto.OrderRequest;
import com.ecobazzer.dto.OrderResponse;
import com.ecobazzer.model.Order;
import com.ecobazzer.model.Product;
import com.ecobazzer.model.User;
import com.ecobazzer.repository.OrderRepository;
import com.ecobazzer.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private ProductRepository productRepository;

    public OrderResponse createOrder(OrderRequest req, User user) {
        Product product = productRepository.findById(req.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        if (product.getStock() < req.getQuantity()) {
            throw new RuntimeException("Insufficient stock");
        }

        Order order = new Order();
        order.setUser(user);
        order.setProduct(product);
        order.setQuantity(req.getQuantity());
        order.setTotalPrice(product.getPrice() * req.getQuantity());
        order.setStatus("PENDING");

        // Reduce stock
        product.setStock(product.getStock() - req.getQuantity());
        productRepository.save(product);

        return toResponse(orderRepository.save(order));
    }

    public List<OrderResponse> getOrdersByUser(User user) {
        return orderRepository.findByUser(user).stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<OrderResponse> getOrdersBySeller(User seller) {
        return orderRepository.findByProductSeller(seller).stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<OrderResponse> getAllOrders() {
        return orderRepository.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    public Optional<Order> findById(Long id) {
        return orderRepository.findById(id);
    }

    public OrderResponse updateStatus(Order order, String status) {
        order.setStatus(status);
        return toResponse(orderRepository.save(order));
    }

    public OrderResponse toResponse(Order o) {
        return new OrderResponse(
            o.getId(),
            o.getUser().getId(), o.getUser().getUsername(),
            o.getProduct().getId(), o.getProduct().getName(),
            o.getQuantity(), o.getTotalPrice(),
            o.getStatus(), o.getCreatedAt()
        );
    }
}
