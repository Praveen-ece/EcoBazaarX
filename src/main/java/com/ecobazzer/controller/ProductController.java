package com.ecobazzer.controller;

import com.ecobazzer.dto.ProductRequest;
import com.ecobazzer.dto.ProductResponse;
import com.ecobazzer.model.Product;
import com.ecobazzer.model.User;
import com.ecobazzer.model.enums.Role;
import com.ecobazzer.service.ProductService;
import com.ecobazzer.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "*")
public class ProductController {

    @Autowired
    private ProductService productService;

    @Autowired
    private UserService userService;

    // GET all active products (all authenticated users)
    @GetMapping
    public ResponseEntity<List<ProductResponse>> getProducts(Authentication auth) {
        User user = (User) auth.getPrincipal();
        if (user.getRole() == Role.ADMIN) {
            return ResponseEntity.ok(productService.getAll());
        } else if (user.getRole() == Role.SELLER) {
            return ResponseEntity.ok(productService.getBySeller(user));
        } else {
            return ResponseEntity.ok(productService.getAllActive());
        }
    }

    // GET single product
    @GetMapping("/{id}")
    public ResponseEntity<?> getProduct(@PathVariable Long id) {
        return productService.findById(id)
                .map(p -> ResponseEntity.ok(productService.toResponse(p)))
                .orElse(ResponseEntity.notFound().build());
    }

    // POST create product (SELLER only)
    @PostMapping
    public ResponseEntity<?> createProduct(@RequestBody ProductRequest req, Authentication auth) {
        User user = (User) auth.getPrincipal();
        if (user.getRole() != Role.SELLER && user.getRole() != Role.ADMIN) {
            return ResponseEntity.status(403).body("Only sellers can add products");
        }
        ProductResponse response = productService.createProduct(req, user);
        return ResponseEntity.ok(response);
    }

    // PUT update product (SELLER - own products only, ADMIN - any)
    @PutMapping("/{id}")
    public ResponseEntity<?> updateProduct(@PathVariable Long id,
                                           @RequestBody ProductRequest req,
                                           Authentication auth) {
        User user = (User) auth.getPrincipal();
        return productService.findById(id).map(p -> {
            if (user.getRole() != Role.ADMIN && !p.getSeller().getId().equals(user.getId())) {
                return ResponseEntity.status(403).body("Not authorized");
            }
            return ResponseEntity.ok(productService.updateProduct(p, req));
        }).orElse(ResponseEntity.notFound().build());
    }

    // DELETE product (soft delete)
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteProduct(@PathVariable Long id, Authentication auth) {
        User user = (User) auth.getPrincipal();
        return productService.findById(id).map(p -> {
            if (user.getRole() != Role.ADMIN && !p.getSeller().getId().equals(user.getId())) {
                return ResponseEntity.status(403).body("Not authorized");
            }
            productService.deleteProduct(p);
            return ResponseEntity.ok("Product deleted");
        }).orElse(ResponseEntity.notFound().build());
    }
}
