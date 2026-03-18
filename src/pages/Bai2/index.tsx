import { Tabs } from "antd";
import BlockOfKnowledge from "./components/BlockOfKnowledge";
import SubjectForm from "./components/SubjectForm";
import QuestionForm from "./components/QuestionForm";
import ExamStructureForm from "./components/ExamStructureForm";
import CreateExamForm from "./components/CreateExamForm";

const { TabPane } = Tabs;

export default function QuestionBank() {
  return (
    <Tabs defaultActiveKey="1">

      <TabPane tab="Khối kiến thức" key="1">
        <BlockOfKnowledge />
      </TabPane>

      <TabPane tab="Môn học" key="2">
        <SubjectForm />
      </TabPane>

      <TabPane tab="Câu hỏi" key="3">
        <QuestionForm />
      </TabPane>

      <TabPane tab="Cấu trúc đề" key="4">
        <ExamStructureForm />
      </TabPane>

      <TabPane tab="Tạo đề thi" key="5">
        <CreateExamForm />
      </TabPane>

    </Tabs>
  );
}