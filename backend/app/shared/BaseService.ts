export class BaseService {
  /**
   * Méthode utilitaire pour générer les timestamps
   * @returns {{ createdAt: Date; updatedAt: Date }}
   */
  public _generateTimestamps(): { createdAt: Date; updatedAt: Date } {
    const now = new Date();
    return {
      createdAt: now,
      updatedAt: now,
    };
  }
}