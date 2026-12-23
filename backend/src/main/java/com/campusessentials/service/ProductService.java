package com.campusessentials.service;

import com.campusessentials.dto.ProductRequest;
import com.campusessentials.dto.ProductResponse;
import com.campusessentials.entity.Product;
import com.campusessentials.exception.ResourceNotFoundException;
import com.campusessentials.mapper.ProductMapper;
import com.campusessentials.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class ProductService {
    private final ProductRepository repository;
    private final ProductMapper mapper;

    public ProductService(ProductRepository repository, ProductMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    @Transactional(readOnly = true)
    public List<ProductResponse> findAll() {
        return repository.findAll().stream().map(mapper::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public ProductResponse findById(Long id) {
        return mapper.toResponse(getProduct(id));
    }

    @Transactional(readOnly = true)
    public List<ProductResponse> search(String name) {
        return repository.findByNameContainingIgnoreCase(name).stream().map(mapper::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public List<ProductResponse> findByCategory(String category) {
        return repository.findByCategoryIgnoreCase(category).stream().map(mapper::toResponse).toList();
    }

    public ProductResponse create(ProductRequest request) {
        return mapper.toResponse(repository.save(mapper.toEntity(request)));
    }

    public ProductResponse update(Long id, ProductRequest request) {
        Product product = getProduct(id);
        mapper.updateEntity(product, request);
        return mapper.toResponse(repository.save(product));
    }

    public void delete(Long id) {
        repository.delete(getProduct(id));
    }

    private Product getProduct(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product " + id + " was not found"));
    }
}
