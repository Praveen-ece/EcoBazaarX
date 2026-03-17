package com.ecobazzer.repository;

import com.ecobazzer.model.Product;
import com.ecobazzer.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findBySeller(User seller);
    List<Product> findByActiveTrue();
    List<Product> findBySellerAndActiveTrue(User seller);
    List<Product> findByCategoryAndActiveTrue(String category);
}
