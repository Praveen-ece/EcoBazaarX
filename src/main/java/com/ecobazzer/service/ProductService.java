package com.ecobazzer.service;

import com.ecobazzer.dto.ProductRequest;
import com.ecobazzer.dto.ProductResponse;
import com.ecobazzer.model.Product;
import com.ecobazzer.model.User;
import com.ecobazzer.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    public ProductResponse createProduct(ProductRequest req, User seller) {
        Product p = new Product();
        p.setName(req.getName());
        p.setDescription(req.getDescription());
        p.setPrice(req.getPrice());
        p.setStock(req.getStock());
        p.setCategory(req.getCategory());
        p.setImageUrl(req.getImageUrl());
        p.setSeller(seller);
        p.setActive(true);
        return toResponse(productRepository.save(p));
    }

    public List<ProductResponse> getAllActive() {
        return productRepository.findByActiveTrue().stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<ProductResponse> getAll() {
        return productRepository.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<ProductResponse> getBySellerActive(User seller) {
        return productRepository.findBySellerAndActiveTrue(seller).stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<ProductResponse> getBySeller(User seller) {
        return productRepository.findBySeller(seller).stream().map(this::toResponse).collect(Collectors.toList());
    }

    public Optional<Product> findById(Long id) {
        return productRepository.findById(id);
    }

    public ProductResponse updateProduct(Product p, ProductRequest req) {
        p.setName(req.getName());
        p.setDescription(req.getDescription());
        p.setPrice(req.getPrice());
        p.setStock(req.getStock());
        p.setCategory(req.getCategory());
        if (req.getImageUrl() != null) p.setImageUrl(req.getImageUrl());
        return toResponse(productRepository.save(p));
    }

    public void deleteProduct(Product p) {
        p.setActive(false);
        productRepository.save(p);
    }

    public ProductResponse toResponse(Product p) {
        return new ProductResponse(
            p.getId(), p.getName(), p.getDescription(),
            p.getPrice(), p.getStock(), p.getCategory(),
            p.getImageUrl(), p.getActive(),
            p.getSeller().getId(), p.getSeller().getUsername(),
            p.getCreatedAt()
        );
    }
}
