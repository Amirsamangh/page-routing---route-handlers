export default function handler(req, res) {
    const { productId } = req.query
    const products = [
        { id:'1', title: 'product_1', price: '250' },
        { id:'2', title: 'product_2', price: '500' },
        { id:'3', title: 'product_3', price: '700' },
        { id:'4', title: 'product_4', price: '120' }
    ]
    res.status(201).json(products.find(p => p.id == productId))
}