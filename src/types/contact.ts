export enum ContactAction {
  Call = "call",
  Email = "email",
  Redirection = "redirection",
}

export type ContactInteractiveCard = {
  icon: string;
  label: string;
  lines: string[];
  action?: ContactAction;
  actionValue?: string;
};
