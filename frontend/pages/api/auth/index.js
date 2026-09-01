// simple auth placeholder
import prisma from '../../../lib/prisma'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export default async function handler(req,res){
  if(req.method === 'POST'){
    const { email, password } = req.body
    const user = await prisma.user.findUnique({where:{email}})
    if(!user) return res.status(401).json({error:'نام کاربری یا رمز عبور اشتباه است'})
    const ok = await bcrypt.compare(password, user.password)
    if(!ok) return res.status(401).json({error:'نام کاربری یا رمز عبور اشتباه است'})
    const token = jwt.sign({userId:user.id,role:user.role}, process.env.JWT_SECRET || 'dev_secret', {expiresIn:'8h'})
    return res.json({token})
  }
  res.setHeader('Allow',['POST'])
  res.status(405).end()
}
