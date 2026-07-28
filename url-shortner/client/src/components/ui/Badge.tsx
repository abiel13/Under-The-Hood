interface BadgeProps {
  label?: string;
  variant?: "primary" | "secondary" | "success" | "danger";
}

export const Badge = ({ label, variant = "primary" }: BadgeProps) => {
  return <span className={`badge badge-${variant}`}>{label}</span>;
};
