import { Tournament } from '../../../domain/tournament';
import { Injectable } from '@nestjs/common';
import TournamentRepository from '../../../application/ports/tournament.repository';


@Injectable()
export class MockTournamnetRepository extends TournamentRepository {
  findAll(): Promise<Tournament[]> {
    throw new Error('Method not implemented.');
  }

}
