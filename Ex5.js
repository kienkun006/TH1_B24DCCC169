import React, { useState } from "react";

const QuizApp = () => {
  const [crQuest, setCrQuest] = useState(0);
  const [sltAns, setSltAns] = useState({});
  const [res, setRes] = useState(false);

  const quests = [
    {
      id: 1,
      quest: "ReactJS dùng để làm gì?",
      option: ["Mobile App", "Web UI", "Hệ điều hành", "Cơ sở dữ liệu"],
      answer: "Web UI",
    },
    {
      id: 2,
      quest: "Props trong React là gì?",
      option: ["Trạng thái", "Thuộc tính truyền vào", "API", "CSS"],
      answer: "Thuộc tính truyền vào",
    },
    {
      id: 3,
      quest: "State trong React là gì?",
      option: [
        "Quản lý dữ liệu thay đổi",
        "Định nghĩa component",
        "Kết nối Backend",
        "trang trí giao diện",
      ],
      answer: "Quản lý dữ liệu thay đổi",
    },
  ];

  const handleAnswerSelect = (answer) => {
    const questId = quests[crQuest].id;

    setSltAns({
      ...sltAns,
      [questId]: answer,
    });

    if (crQuest < quests.length - 1) {
      setCrQuest(crQuest + 1);
    } else {
      setRes(true);
    }
  };

  const getScore = () => {
    let count = 0;
    quests.forEach((q) => {
      if (sltAns[q.id] === q.answer) {
        count++;
      }
    });
    return count;
  };

  if (res) {
    return (
      <div>
        <h2>Bài 5: Quiz App</h2>
        <div>
          <p>
            Bạn trả lời đúng {getScore()}/{quests.length} câu
          </p>
        </div>
      </div>
    );
  }

  const question = quests[crQuest];

  return (
    <div>
      <h3>Bài 5: Quiz App</h3>

      <div>
        <p>{question.quest}</p>

        <div>
          {question.option.map((option) => (
            <button key={option} onClick={() => handleAnswerSelect(option)}>
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuizApp;