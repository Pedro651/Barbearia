
import {
  Inject,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";

import { Redis } from "ioredis";
import { randomBytes, createHash } from "crypto";

@Injectable()
export class PasswordResetService {
  constructor(
    @Inject("REDIS")
    private readonly redis: Redis,
  ) {}

  // Gerar token e armazenar seu hash no Redis
  async gerarToken(userId: string) {
    const token = randomBytes(32).toString("hex");

    const tokenHash = createHash("sha256")
      .update(token)
      .digest("hex");

    const key = `password-reset:${tokenHash}`;

    await this.redis.set(
      key,
      userId,
      "EX",
      900, // 15 minutos
    );

    return token;
  }

  // Validar token recebido pelo e-mail
  async validarToken(token: string) {
    const tokenHash = createHash("sha256")
      .update(token)
      .digest("hex");

    const key = `password-reset:${tokenHash}`;

    const userId = await this.redis.get(key);

    if (!userId) {
      throw new UnauthorizedException(
        "Token inválido ou expirado.",
      );
    }

    return { userId, key };
  }

  // Excluir token após utilização
  async removerToken(key: string) {
    await this.redis.del(key);
  }
}
