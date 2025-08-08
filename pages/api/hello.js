

export default function handler(req, res) {
    if(req.method !== 'POST') {
        res.status(405).json('Method Not Allowed')
    }
    res.status(201).json({ name: 'saman', last_name: 'gharechahi' })
}