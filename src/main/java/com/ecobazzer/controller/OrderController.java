package com.ecobazzer.controller;

import com.ecobazzer.dto.OrderRequest;
import com.ecobazzer.dto.OrderResponse;
import com.ecobazzer.model.User;
import com.ecobazzer.model.enums.Role;
import com.ecobazzer.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired
    private OrderService orderService;

    // GET orders (role-based)
    @GetMapping
    public ResponseEntity<List<OrderResponse>> getOrders(Authentication auth) {
        User user = (User) auth.getPrincipal();
        if (user.getRole() == Role.ADMIN) {
            return ResponseEntity.ok(orderService.getAllOrders());
        } else if (user.getRole() == Role.SELLER) {
            return ResponseEntity.ok(orderService.getOrdersBySeller(user));
        } else {
            return ResponseEntity.ok(orderService.getOrdersByUser(user));
        }
    }

    // POST place order (USER only)
    @PostMapping
    public ResponseEntity<?> placeOrder(@RequestBody OrderRequest req, Authentication auth) {
        User user = (User) auth.getPrincipal();
        if (user.getRole() != Role.USER) {
            return ResponseEntity.status(403).body("Only users can place orders");
        }
        try {
            return ResponseEntity.ok(orderService.createOrder(req, user));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // PUT update order status (SELLER or ADMIN)
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id,
                                          @RequestParam String status,
                                          Authentication auth) {
        User user = (User) auth.getPrincipal();
        if (user.getRole() == Role.USER) {
            return ResponseEntity.status(403).body("Not authorized");
        }
        return orderService.findById(id).map(o -> {
            if (user.getRole() == Role.SELLER && !o.getProduct().getSeller().getId().equals(user.getId())) {
                return ResponseEntity.status(403).body("Not authorized");
            }
            return ResponseEntity.ok(orderService.updateStatus(o, status));
        }).orElse(ResponseEntity.notFound().build());
    }
}
