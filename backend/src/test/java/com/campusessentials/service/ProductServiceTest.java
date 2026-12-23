package com.campusessentials.service;

import com.campusessentials.dto.ProductRequest;
import com.campusessentials.dto.ProductResponse;
import com.campusessentials.entity.Product;
import com.campusessentials.exception.ResourceNotFoundException;
import com.campusessentials.mapper.ProductMapper;
import com.campusessentials.repository.ProductRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProductServiceTest {
    @Mock ProductRepository repository;
    private ProductService service;
    private final ProductMapper mapper = new ProductMapper();

    @BeforeEach
    void setUp() { service = new ProductService(repository, mapper); }

    @Test
    void createsProduct() {
        when(repository.save(any(Product.class))).thenAnswer(invocation -> {
            Product product = invocation.getArgument(0);
            product.setId(8L);
            return product;
        });
        ProductResponse result = service.create(request("Lecture Notebook", "12.99"));
        assertEquals(8L, result.id());
        assertEquals("Lecture Notebook", result.name());
        assertEquals(new BigDecimal("12.99"), result.price());
    }

    @Test
    void getsAllProducts() {
        Product one = product(1L, "Notebook");
        Product two = product(2L, "Pen");
        when(repository.findAll()).thenReturn(List.of(one, two));
        assertEquals(List.of("Notebook", "Pen"), service.findAll().stream().map(ProductResponse::name).toList());
    }

    @Test
    void getsProductById() {
        when(repository.findById(3L)).thenReturn(Optional.of(product(3L, "Pencil")));
        assertEquals("Pencil", service.findById(3L).name());
    }

    @Test
    void updatesProduct() {
        when(repository.findById(3L)).thenReturn(Optional.of(product(3L, "Old name")));
        when(repository.save(any(Product.class))).thenAnswer(invocation -> invocation.getArgument(0));
        ProductResponse result = service.update(3L, request("New name", "15.00"));
        assertEquals("New name", result.name());
        assertEquals(new BigDecimal("15.00"), result.price());
    }

    @Test
    void deletesProduct() {
        Product product = product(4L, "Folder");
        when(repository.findById(4L)).thenReturn(Optional.of(product));
        service.delete(4L);
        verify(repository).delete(product);
    }

    @Test
    void rejectsMissingProduct() {
        when(repository.findById(99L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> service.findById(99L));
    }

    private ProductRequest request(String name, String price) {
        return new ProductRequest(name, "Description", new BigDecimal(price), "Notebooks", null, 5);
    }

    private Product product(Long id, String name) {
        Product product = new Product();
        product.setId(id);
        product.setName(name);
        product.setDescription("Description");
        product.setPrice(new BigDecimal("12.99"));
        product.setCategory("Study");
        product.setStockQuantity(4);
        return product;
    }
}
