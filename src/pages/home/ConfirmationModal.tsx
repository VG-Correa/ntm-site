import Modal from '../../components/ui/Modal'
import Button from '../../components/ui/Button'

export default function ConfirmationModal({ open, onClose }: { open: boolean; onClose: () => void }) {
	return (
		<Modal open={open} onClose={onClose}>
			<h3 className="text-2xl font-bold text-fire-500 dark:text-white mb-4">Inscrição recebida! ✨</h3>
			<p className="text-gray-600 dark:text-brand-100 leading-relaxed">
				Recebemos sua pré-inscrição. Em até 48h entraremos em contato para confirmar a vaga e os dados de pagamento.
			</p>
			<div className="mt-6">
				<Button 
					variant="primary" 
					onClick={onClose} 
					className="relative px-6 py-2 font-medium rounded-full bg-fire-500 hover:bg-fire-600 text-white transform hover:-translate-y-0.5 transition-all duration-200"
				>
					Fechar
				</Button>
			</div>
		</Modal>
	)
}


