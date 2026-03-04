import React, { useState } from 'react';
import {
  Card,
  InputNumber,
  Button,
  Typography,
  message,
  Space,
  Progress,
} from 'antd';
import { TrophyOutlined, ReloadOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const Bai1: React.FC = () => {
  const [randomNumber, setRandomNumber] = useState<number>(
    Math.floor(Math.random() * 100) + 1
  );
  const [guess, setGuess] = useState<number | null>(null);
  const [count, setCount] = useState<number>(0);
  const [gameOver, setGameOver] = useState<boolean>(false);

  const maxTurns = 10;

  const handleGuess = () => {
    if (guess == null) return;

    if (count >= maxTurns - 1) {
      message.error(`Hết lượt! Số đúng là ${randomNumber}`);
      setGameOver(true);
      setCount(maxTurns);
      return;
    }

    if (guess < randomNumber) message.warning('Bạn đoán quá thấp!');
    else if (guess > randomNumber) message.warning('Bạn đoán quá cao!');
    else {
      message.success('Chúc mừng! Bạn đã đoán đúng!');
      setGameOver(true);
    }

    setCount(count + 1);
  };

  const resetGame = () => {
    setRandomNumber(Math.floor(Math.random() * 100) + 1);
    setCount(0);
    setGameOver(false);
    setGuess(null);
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '80vh',
      }}
    >
      <Card
        style={{
          width: 450,
          borderRadius: 20,
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        }}
      >
        <Title level={3} style={{ textAlign: 'center' }}>
          Đoán Số
        </Title>

        <Text>
          Đoán số từ <b>1 đến 100</b>
        </Text>

        <br />
        <Text type="secondary">
          Số lượt còn lại: {maxTurns - count}
        </Text>

        <Progress
          percent={(count / maxTurns) * 100}
          showInfo={false}
          strokeColor="#ff4d4f"
          style={{ marginTop: 10 }}
        />

        <Space
          direction="vertical"
          style={{ width: '100%', marginTop: 25 }}
          size="large"
        >
          <InputNumber
            min={1}
            max={100}
            value={guess ?? undefined}
            onChange={(value) => setGuess(value ?? null)}
            disabled={gameOver}
            style={{ width: '100%' }}
            size="large"
            placeholder="Nhập số bạn đoán"
          />

          <Button
            type="primary"
            size="large"
            block
            onClick={handleGuess}
            disabled={gameOver}
          >
            Đoán ngay
          </Button>

          <Button
            icon={<ReloadOutlined />}
            size="large"
            block
            onClick={resetGame}
          >
            Chơi lại
          </Button>
        </Space>
      </Card>
    </div>
  );
};

export default Bai1;