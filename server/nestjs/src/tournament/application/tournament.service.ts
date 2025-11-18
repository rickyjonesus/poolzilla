import { Injectable, Post } from "@nestjs/common";
import { Tournament } from "../domain/tournament";
import GameRepository from "./ports/tournament.repository";
import PlayerRepository from "../../player/application/ports/player.repository";
import TournamentRepository from "./ports/tournament.repository";

@Injectable()
export class TournamentService{
    constructor(
        private readonly tournamentRepository: TournamentRepository
    ) {}

    async getTournaments(): Promise<Tournament[]> {
        return this.tournamentRepository.findAll();
    }


async buildTournament(): Promise<Tournament[]> {
return [new Tournament()]; // Return the structured tournament   
}}