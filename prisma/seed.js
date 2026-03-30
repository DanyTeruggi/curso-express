// Utilizamos el cliente de Prisma para interactuar con la base de datos
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {

   // limpiar tablas
  // await prisma.appointment.deleteMany();
  // await prisma.timeBlock.deleteMany();
  // await prisma.user.deleteMany();



  // Crear usuarios
  const user1 = await prisma.user.create({
    data: {
      email: 'user1@example.com',
      password: 'password123',
      name: 'User One',
      role: 'USER'
    },
  });

  const user2 = await prisma.user.create({
    data: {
      email: 'admin@example.com', //"email": "capo@example.com",
      password: 'admin123', //"password": "Password-capo",
      name: 'Admin User', //"name": "Daniel capo"
      role: 'ADMIN'
    },
  });

  // Crear bloques de tiempo
  const timeBlock1 = await prisma.timeBlock.create({
    data: {
      startTime: new Date('2024-07-01T09:00:00Z'),
      endTime: new Date('2024-07-01T10:00:00Z'),
    },
  });

  const timeBlock2 = await prisma.timeBlock.create({
    data: {
      startTime: new Date('2024-07-01T10:00:00Z'),
      endTime: new Date('2024-07-01T11:00:00Z'),
    },
  });

  // Crear citas
  await prisma.appointment.create({
    data: {
      date: new Date('2024-07-01'),
      user: { connect: { id: user1.id } },
      timeBlock: { connect: { id: timeBlock1.id } },
    },
  });

  await prisma.appointment.create({
    data: {
      date: new Date('2024-07-01'),
      user: { connect: { id: user2.id } },
      timeBlock: { connect: { id: timeBlock2.id } },
    },
  });
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });