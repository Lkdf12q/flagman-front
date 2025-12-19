import { useState } from 'react';
import { 
  ChakraProvider, 
  Box, 
  Button, 
  Input, 
  VStack, 
  Heading, 
  Text 
} from '@chakra-ui/react';

function App() {
  const [page, setPage] = useState('login');

  // Страница логина
  if (page === 'login') {
    return (
      <ChakraProvider>
        <Box p="32px" maxW="400px" mx="auto" mt="80px">
          <Heading mb="24px">Вход в Flagman</Heading>
          <VStack spacing="16px">
            <Input placeholder="Email" />
            <Input type="password" placeholder="Пароль" />
            <Button colorScheme="blue" width="100%" onClick={() => setPage('dashboard')}>
              Войти
            </Button>
            <Button variant="ghost" onClick={() => alert('Регистрация - заглушка')}>
              Зарегистрироваться
            </Button>
          </VStack>
        </Box>
      </ChakraProvider>
    );
  }

  // Дашборд
  if (page === 'dashboard') {
    return (
      <ChakraProvider>
        <Box p="24px">
          <Heading mb="24px">Панель управления</Heading>
          
          <Box display="grid" gridTemplateColumns={["1fr", "1fr 1fr"]} gap="24px" mb="32px">
            <Box borderWidth="1px" borderRadius="lg" p="24px">
              <Heading size="md">Отправить документ</Heading>
              <Text mt="8px">Отправьте документ на подпись сотруднику</Text>
              <Button colorScheme="blue" mt="16px" onClick={() => setPage('send')}>
                Отправить
              </Button>
            </Box>
            
            <Box borderWidth="1px" borderRadius="lg" p="24px">
              <Heading size="md">Входящие документы</Heading>
              <Text mt="8px">2 документа ожидают подписи</Text>
              <Button colorScheme="green" mt="16px" onClick={() => alert('Список документов - заглушка')}>
                Просмотреть
              </Button>
            </Box>
          </Box>

          <Heading size="md" mb="16px">Последние документы</Heading>
          <Box borderWidth="1px" borderRadius="lg" p="16px" mb="12px">
            <Text fontWeight="bold">Договор №1</Text>
            <Text color="#ed8936">Ожидает подписи</Text>
          </Box>
          <Box borderWidth="1px" borderRadius="lg" p="16px">
            <Text fontWeight="bold">Приказ №5</Text>
            <Text color="#38a169">Подписан</Text>
          </Box>
        </Box>
      </ChakraProvider>
    );
  }

  // Отправка документа
  if (page === 'send') {
    return (
      <ChakraProvider>
        <Box p="32px" maxW="600px" mx="auto">
          <Heading mb="24px">Отправить документ на подпись</Heading>
          <VStack spacing="16px">
            <Input placeholder="Выберите сотрудника" />
            <Input placeholder="Название документа" />
            <Input type="file" />
            <Button colorScheme="blue" width="100%" onClick={() => {
              alert('Документ отправлен!');
              setPage('dashboard');
            }}>
              Отправить на подпись
            </Button>
            <Button variant="outline" width="100%" onClick={() => setPage('dashboard')}>
              Назад
            </Button>
          </VStack>
        </Box>
      </ChakraProvider>
    );
  }

  return null;
}

export default App;