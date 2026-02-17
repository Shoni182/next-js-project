// 1 Робимо цей пейдж клієнтським
'use client';
import { getNotes, Note } from '@/lib/api';
import NoteList from '@/components/NoteList/NoteList';
import { useState } from 'react';

// Переробили цю функцію бо вона неможе бути асинїронною в клієнській
const Notes = () => {
  // данні з серверу це масив тому. і типізація відповідна <Note[]>([])
  const [data, setData] = useState<Note[]>([]);

  //  Створюємо handleClick як async
  const handleClick = async () => {
    // await запит написали тут
    const response = await getNotes();
    if (response?.notes) {
      setData(response.notes);
    }
  };

  return (
    <section>
      <h1>Notes list</h1>
      <button onClick={handleClick}>Find Notes</button>
      {data.length > 0 && <NoteList notes={data} />}
    </section>
  );
};

export default Notes;
