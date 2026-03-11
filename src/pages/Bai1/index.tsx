import { useState } from "react";
import { Card, Button, Space, Table } from "antd";

const choices = ["Kéo", "Búa", "Bao"];

interface Game {
  key: number;
  player: string;
  computer: string;
  result: string;
}

export default function RockPaperScissors() {
  const [history, setHistory] = useState<Game[]>([]);

  const getResult = (player: string, computer: string) => {
    if (player === computer) return "Hòa";

    if (
      (player === "Kéo" && computer === "Bao") ||
      (player === "Búa" && computer === "Kéo") ||
      (player === "Bao" && computer === "Búa")
    )
      return "Thắng";

    return "Thua";
  };

  const play = (playerChoice: string) => {
    const computerChoice =
      choices[Math.floor(Math.random() * choices.length)];

    const result = getResult(playerChoice, computerChoice);

    const newGame: Game = {
      key: Date.now(),
      player: playerChoice,
      computer: computerChoice,
      result,
    };

    setHistory([newGame, ...history]);
  };

  const columns = [
    { title: "Bạn chọn", dataIndex: "player" },
    { title: "Máy chọn", dataIndex: "computer" },
    { title: "Kết quả", dataIndex: "result" },
  ];

  return (
    <Card title="Trò chơi Oẳn Tù Tì">
      <Space style={{ marginBottom: 20 }}>
        <Button onClick={() => play("Kéo")}>Kéo</Button>
        <Button onClick={() => play("Búa")}>Búa</Button>
        <Button onClick={() => play("Bao")}>Bao</Button>
      </Space>

      <Table columns={columns} dataSource={history} pagination={false} />
    </Card>
  );
}