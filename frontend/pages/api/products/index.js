import prisma from '../../../lib/prisma'

export default async function handler(req, res){
  if(req.method === 'GET'){
    const products = await prisma.product.findMany({take:50, include:{category:true}})
    return res.json(products)
  }
  if(req.method === 'POST'){
    // protected endpoint -- placeholder
    const data = req.body
    const created = await prisma.product.create({data})
    return res.status(201).json(created)
  }
  res.setHeader('Allow', ['GET','POST'])
  res.status(405).end(`Method ${req.method} Not Allowed`)
}
