const onFinish = async (values) => {
  try {
    // 1. ПЕРЕВІРКА: Шукаємо користувача з таким же логіном АБО поштою
    const { data: existingUser, error: checkError } = await supabase
      .from('profiles')
      .select('username, email')
      .or(`username.eq.${values.username},email.eq.${values.email}`);

    if (checkError) {
      message.error('Помилка при перевірці даних: ' + checkError.message);
      return;
    }

    // 2. Якщо база щось повернула, значить хтось уже зареєстрований
    if (existingUser && existingUser.length > 0) {
      // Перевіряємо, що саме зайняте, щоб дати точну відповідь
      const isLoginTaken = existingUser.some(u => u.username === values.username);
      const isEmailTaken = existingUser.some(u => u.email === values.email);

      if (isLoginTaken) {
        message.error('Цей логін уже зайнятий! Оберіть інший.');
      } else if (isEmailTaken) {
        message.error('Користувач із такою поштою вже зареєстрований.');
      }
      return;
    }

    // 3. Якщо все чисто — створюємо нового користувача
    const { error: insertError } = await supabase
      .from('profiles')
      .insert([
        { 
          username: values.username, 
          email: values.email, 
          password: values.password 
        }
      ]);

    if (insertError) {
      message.error('Не вдалося зареєструвати: ' + insertError.message);
    } else {
      message.success('Реєстрація успішна! Ласкаво просимо.');
      navigate('/login');
    }
  } catch (err) {
    message.error('Сталася непередбачувана помилка');
    console.error(err);
  }
};