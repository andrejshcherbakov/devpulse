import type * as vscode from 'vscode';

/**
 * Documents we consider "user-editable workspace content".
 * Excludes output channels, terminals, settings, extension logs, etc.
 * Notebook cells count as activity (typing, selection) but are not file events.
 */
export function isTrackedTextDocument(document: vscode.TextDocument): boolean {
  if (document.isClosed) return false;
  return isTrackedActivityUri(document.uri);
}

export function isTrackedActivityUri(uri: vscode.Uri): boolean {
  const { scheme } = uri;
  return scheme === 'file' || scheme === 'untitled' || scheme === 'vscode-notebook-cell';
}

/**
 * Paths emitted as file_save / file_switch.
 * Notebook cells stay activity-only so those events are not a second stream.
 */
export function isTrackedWorkspaceFileUri(uri: vscode.Uri): boolean {
  return uri.scheme === 'file' || uri.scheme === 'untitled';
}
