import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // i9ari el Token mel Header
      ignoreExpiration: false,
      secretOrKey: 'nour_secret_key_123', // lezem nafs el secret elli fel module!
    });
  }
async validate(payload: any) {
  // 1. Tawa raddineha 'id' (mouch userId) bech el Controller yel9aha
  // 2. Thabbet elli el payload fih 'sub' (elli houwa el ID jey mel AuthService)
  return { 
    id: payload.sub, 
    email: payload.email, 
    role: payload.role 
  };
}

}