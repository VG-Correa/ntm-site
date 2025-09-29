import Modal from '../../components/ui/Modal'

type Instructor = { name: string; role: string; bio: string }

export default function InstructorModal({ open, onClose, instructor }: { open: boolean; onClose: () => void; instructor: Instructor }) {
	return (
		<Modal open={open} onClose={onClose}>
			<h3 className="text-2xl font-bold text-fire-500 dark:text-white mb-2">{instructor.name}</h3>
			<p className="text-lg font-medium text-gray-700 dark:text-brand-200 mb-4">{instructor.role}</p>
			<p className="text-gray-600 dark:text-brand-100 leading-relaxed">{instructor.bio}</p>
		</Modal>
	)
}


