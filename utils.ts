import { Tool, Task } from './types';
import { TIER_THRESHOLDS, XP_VALUES } from './constants';

const TEXT_FIELDS: (keyof Tool)[] = [
  'latarBelakang', 'fungsiTujuan', 'fiturUtama', 'fiturPendukung', 
  'targetUser', 'benefit', 'teknologi', 'monetisasi', 'branding', 'catatan'
];

export const calculateToolXPAndTier = (tool: Partial<Tool>, allTasks: Task[]): { xp: number, tier: number } => {
  let totalXp = 0;

  // XP from filled fields
  TEXT_FIELDS.forEach(field => {
    if (tool[field] && (tool[field] as string).trim() !== '') {
      totalXp += XP_VALUES.FIELD_FILLED;
    }
  });

  // XP from generated image
  if (tool.generatedImage) {
    totalXp += XP_VALUES.IMAGE_GENERATED;
  }
  
  // XP from tasks for this specific tool
  const toolTasks = allTasks.filter(task => task.toolId === tool.id);
  toolTasks.forEach(task => {
    totalXp += XP_VALUES.TASK_ADDED; // XP for adding the task
    if (task.completed) {
      totalXp += XP_VALUES.TASK_COMPLETED; // XP for completing it
    }
  });

  // Determine tier
  let tier = 1;
  for (let i = TIER_THRESHOLDS.length - 1; i >= 0; i--) {
    if (totalXp >= TIER_THRESHOLDS[i]) {
      tier = i + 1;
      break;
    }
  }

  return { xp: totalXp, tier };
};
