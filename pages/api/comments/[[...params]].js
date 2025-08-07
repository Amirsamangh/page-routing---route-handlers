export default function handler(req, res) {
    const { params } = req.query
    console.log(params);
    res.status(201).json({ id: params, title: `product_${params}`, price: '250' })
}