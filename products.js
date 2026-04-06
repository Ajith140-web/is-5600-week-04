/**
 * Delete a product
 */
async function remove(id) {
  console.log(`Deleting product with id: ${id}`)
  return true
}

/**
 * Update a product
 */
async function update(id, data) {
  console.log(`Updating product ${id} with data:`, data)
  return true
}