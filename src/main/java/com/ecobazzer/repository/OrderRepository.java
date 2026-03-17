package com.ecobazzer.repository;

import com.ecobazzer.model.Order;
import com.ecobazzer.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUser(User user);
    List<Order> findByProductSeller(User seller);
}
