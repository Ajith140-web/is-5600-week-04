/**
 * Delete a product
 */
async function deleteProduct(req, res) {
  const { id } = req.params

  await Products.delete(id)

  console.log(`Product ${id} deleted`)
  res.status(202).json({ message: 'Product deleted' })
}

/**
 * Update a product
 */
async function updateProduct(req, res) {
  const { id } = req.params

  await Products.update(id, req.body)

  console.log(`Product ${id} updated`)
  res.status(200).json({ message: 'Product updated' })
}