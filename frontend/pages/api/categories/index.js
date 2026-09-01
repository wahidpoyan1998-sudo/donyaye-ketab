import prisma from '../../../../lib/prisma'

export default async function handler(req, res){
  if(req.method === 'GET'){
    const categories = await prisma.category.findMany({take:100})
    return res.json(categories)
  }
  if(req.method === 'POST'){
    const data = req.body
    const created = await prisma.category.create({data})
    return res.status(201).json(created)
  }
  res.setHeader('Allow', ['GET','POST'])
  res.status(405).end()
}
