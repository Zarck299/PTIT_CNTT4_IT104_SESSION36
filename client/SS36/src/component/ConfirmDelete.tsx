import { Modal, Button } from "react-bootstrap";

interface ConfirmDeleteProps {
  show: boolean;
  taskName: string;
  onCancel: () => void;
  onConfirm: () => void;
}

const ConfirmDelete = ({ show, taskName, onCancel, onConfirm }: ConfirmDeleteProps) => {
  return (
    <Modal show={show} onHide={onCancel} centered>
      <Modal.Header closeButton>
        <Modal.Title>Xác nhận</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        Bạn có chắc chắn muốn xóa công việc <b>{taskName}</b> không?
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onCancel}>
          Hủy
        </Button>
        <Button variant="danger" onClick={onConfirm}>
          Xóa
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ConfirmDelete;
