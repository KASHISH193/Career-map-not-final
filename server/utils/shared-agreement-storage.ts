import { TutoringAgreement } from '../../shared/agreements';

// In-memory storage for agreements (simulating database)
class AgreementStorage {
  private agreements: Map<string, TutoringAgreement> = new Map();
  private nextId = 1;

  // Generate a unique ID
  private generateId(): string {
    return `agreement_${this.nextId++}`;
  }

  // Create a new agreement
  create(agreementData: Omit<TutoringAgreement, '_id' | 'createdAt' | 'updatedAt'>): TutoringAgreement {
    const id = this.generateId();
    const now = new Date();
    
    const agreement: TutoringAgreement = {
      _id: id,
      ...agreementData,
      createdAt: now,
      updatedAt: now
    };

    this.agreements.set(id, agreement);
    console.log(`Agreement created: ${id} between tutor ${agreement.tutorId} and student ${agreement.studentId}`);
    
    return agreement;
  }

  // Get agreement by ID
  findById(id: string): TutoringAgreement | null {
    return this.agreements.get(id) || null;
  }

  // Find agreements by criteria
  find(criteria: { 
    tutorId?: string; 
    studentId?: string; 
    status?: string;
    $or?: Array<{ tutorId?: string; studentId?: string }>;
  }): TutoringAgreement[] {
    const results: TutoringAgreement[] = [];

    for (const agreement of this.agreements.values()) {
      let matches = true;

      // Handle $or criteria
      if (criteria.$or) {
        const orMatches = criteria.$or.some(orCondition => {
          let orMatch = true;
          if (orCondition.tutorId && agreement.tutorId !== orCondition.tutorId) orMatch = false;
          if (orCondition.studentId && agreement.studentId !== orCondition.studentId) orMatch = false;
          return orMatch;
        });
        if (!orMatches) matches = false;
      }

      // Handle direct criteria
      if (criteria.tutorId && agreement.tutorId !== criteria.tutorId) matches = false;
      if (criteria.studentId && agreement.studentId !== criteria.studentId) matches = false;
      if (criteria.status && agreement.status !== criteria.status) matches = false;

      if (matches) {
        results.push(agreement);
      }
    }

    // Sort by creation date (newest first)
    return results.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  // Update an agreement
  update(id: string, updates: Partial<TutoringAgreement>): TutoringAgreement | null {
    const agreement = this.agreements.get(id);
    if (!agreement) return null;

    const updatedAgreement = {
      ...agreement,
      ...updates,
      updatedAt: new Date()
    };

    this.agreements.set(id, updatedAgreement);
    console.log(`Agreement updated: ${id}`);
    
    return updatedAgreement;
  }

  // Delete an agreement
  delete(id: string): boolean {
    const deleted = this.agreements.delete(id);
    if (deleted) {
      console.log(`Agreement deleted: ${id}`);
    }
    return deleted;
  }

  // Get all agreements
  getAll(): TutoringAgreement[] {
    return Array.from(this.agreements.values())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  // Get statistics
  getStats() {
    const agreements = Array.from(this.agreements.values());
    return {
      total: agreements.length,
      pending: agreements.filter(a => a.status === 'pending').length,
      active: agreements.filter(a => a.status === 'active').length,
      completed: agreements.filter(a => a.status === 'completed').length,
      cancelled: agreements.filter(a => a.status === 'cancelled').length,
      disputed: agreements.filter(a => a.status === 'disputed').length
    };
  }

  // Clear all agreements (for testing)
  clear(): void {
    this.agreements.clear();
    this.nextId = 1;
    console.log('All agreements cleared');
  }
}

// Export singleton instance
export const agreementStorage = new AgreementStorage();

// Seed some sample agreements for testing
export const seedAgreements = () => {
  console.log('Seeding sample agreements...');
  
  // Sample agreement 1
  agreementStorage.create({
    tutorId: 'mentor-1',
    studentId: 'user-123',
    subject: 'Computer Science',
    hourlyRate: 2000,
    totalHours: 10,
    totalAmount: 20000,
    startDate: new Date(),
    endDate: new Date(Date.now() + (30 * 24 * 60 * 60 * 1000)),
    terms: {
      sessionDuration: 60,
      sessionsPerWeek: 2,
      cancellationPolicy: '24h',
      reschedulePolicy: 'unlimited',
      refundPolicy: '7-days',
      expectations: ['Learn programming fundamentals', 'Complete assignments'],
      deliverables: ['Weekly progress reports', 'Practice exercises'],
      specialRequirements: 'Need help with Java programming',
      meetingType: 'online',
      timezone: 'Asia/Karachi'
    },
    status: 'pending',
    paymentStatus: 'pending',
    signatures: {}
  });

  // Sample agreement 2
  agreementStorage.create({
    tutorId: 'mentor-2',
    studentId: 'user-456',
    subject: 'Mathematics',
    hourlyRate: 1500,
    totalHours: 8,
    totalAmount: 12000,
    startDate: new Date(),
    endDate: new Date(Date.now() + (21 * 24 * 60 * 60 * 1000)),
    terms: {
      sessionDuration: 90,
      sessionsPerWeek: 1,
      cancellationPolicy: '12h',
      reschedulePolicy: '2-per-week',
      refundPolicy: 'unused-sessions',
      expectations: ['Improve calculus understanding', 'Prepare for exams'],
      deliverables: ['Practice problems', 'Mock tests'],
      specialRequirements: 'Focus on integration and differentiation',
      meetingType: 'hybrid',
      timezone: 'Asia/Karachi'
    },
    status: 'active',
    paymentStatus: 'escrowed',
    signatures: {}
  });

  console.log('Sample agreements seeded successfully');
};
