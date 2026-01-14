package com.neurogine.foodmenu.repository;

import com.neurogine.foodmenu.model.Menu;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MenuRepository extends JpaRepository<Menu, Long> {
    List<Menu> findByCategory(String category);

    List<Menu> findByAvailable(Boolean available);

    List<Menu> findByNameContainingIgnoreCase(String name);
}
