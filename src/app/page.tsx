"use client";
import { useState } from "react";

export default function Home() {
  const [showMessage, setShowMessage] = useState<boolean>(false);

  function toggleMessage(): void {
    setShowMessage((prev) => !prev);
  }

  return (
    <div className="font-sans w-full h-full flex flex-col items-center justify-center">
      <p>Aqui em baixo tem uma mensagem escondida pra você vitória.</p>
      <button
        onClick={toggleMessage}
        className="bg-gray-700 cursor-pointer p-2 rounded"
      >
        {showMessage ? "esconder" : "mostrar"}
      </button>
      {showMessage && (
        <p>
          O seu valor não está naquilo que as pessoas falam de você mas no que
          Jesus vê em você, e ele não vê em você o que elas estão falando de
          você, Ele vê muito além disso. Fique em paz, isso vai passar.
        </p>
      )}
    </div>
  );
}
