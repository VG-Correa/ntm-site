import React from 'react'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'

type EnrollForm = {
	studentName: string
	birthDate: string
	guardianName: string
	phone: string
	email: string
	acceptTerms: boolean
}

type EnrollModalProps = {
	open: boolean
	onClose: () => void
	form: EnrollForm
	errors: Record<string, string>
	firstFieldRef: React.RefObject<HTMLInputElement>
	onChange: (patch: Partial<EnrollForm>) => void
	onSubmit: (e: React.FormEvent) => void
}

export default function EnrollModal({ open, onClose, form, errors, firstFieldRef, onChange, onSubmit }: EnrollModalProps) {
	return (
		<Modal open={open} onClose={onClose}>
			<h3 className="text-2xl font-bold text-fire-500 dark:text-white mb-4">Inscrição - Bombeiro Mirim</h3>
			<form onSubmit={onSubmit} className="mt-3 space-y-4">
				<label className="block">
					<span className="text-sm font-medium text-gray-700 dark:text-brand-100">Nome do aluno</span>
					<Input ref={firstFieldRef} value={form.studentName} onChange={(e) => onChange({ studentName: e.target.value })} required />
					{errors.studentName && <div className="text-red-500 text-sm mt-1">{errors.studentName}</div>}
				</label>

				<label className="block">
					<span className="text-sm font-medium text-gray-700 dark:text-brand-100">Data de nascimento</span>
					<Input type="date" value={form.birthDate} onChange={(e) => onChange({ birthDate: e.target.value })} required />
					{errors.birthDate && <div className="text-red-500 text-sm mt-1">{errors.birthDate}</div>}
				</label>

				<label className="block">
					<span className="text-sm font-medium text-gray-700 dark:text-brand-100">Nome do responsável</span>
					<Input value={form.guardianName} onChange={(e) => onChange({ guardianName: e.target.value })} required />
					{errors.guardianName && <div className="text-red-500 text-sm mt-1">{errors.guardianName}</div>}
				</label>

				<label className="block">
					<span className="text-sm font-medium text-gray-700 dark:text-brand-100">Telefone do responsável</span>
					<Input value={form.phone} onChange={(e) => onChange({ phone: e.target.value })} required />
					{errors.phone && <div className="text-red-500 text-sm mt-1">{errors.phone}</div>}
				</label>

				<label className="block">
					<span className="text-sm font-medium text-gray-700 dark:text-brand-100">Email do responsável (opcional)</span>
					<Input type="email" value={form.email} onChange={(e) => onChange({ email: e.target.value })} />
				</label>

				<label className="mt-4 flex items-center gap-2">
					<input 
						type="checkbox" 
						checked={form.acceptTerms} 
						onChange={(e) => onChange({ acceptTerms: e.target.checked })} 
						className="w-4 h-4 text-fire-500 border-gray-300 rounded focus:ring-fire-500"
					/>
					<span className="text-sm text-gray-700 dark:text-brand-100">Aceito os termos e condições</span>
				</label>
				{errors.acceptTerms && <div className="text-red-500 text-sm mt-1">{errors.acceptTerms}</div>}

				<div className="mt-6 flex gap-3">
					<Button 
						variant="ghost" 
						type="button" 
						onClick={onClose} 
						className="px-6 py-2 font-medium rounded-full border border-brand-700/30 text-brand-700 dark:text-brand-100 hover:text-white hover:border-fire-500/50 transition-colors"
					>
						Cancelar
					</Button>
					<Button 
						variant="primary" 
						type="submit" 
						className="relative px-6 py-2 font-medium rounded-full bg-fire-500 hover:bg-fire-600 text-white transform hover:-translate-y-0.5 transition-all duration-200"
					>
						Enviar inscrição
					</Button>
				</div>
			</form>
		</Modal>
	)
}


