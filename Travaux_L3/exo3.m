% -------------------------------------------------------------------------
% Exercice 3 - f(x) = x * exp(-x²)    tol = 1e-16
% -------------------------------------------------------------------------

clear; clc;

f  = @(x) x .* exp(-x.^2);
df = @(x) exp(-x.^2) .* (1 - 2*x.^2);   % dérivée

x0_list = [0.3 0.4 0.5 0.6 0.7];
tol = 1e-16;
maxit = 100;

fprintf('\nExercice 3 - Racine de x*exp(-x²)  (racine évidente = 0)\n\n');

for x0 = x0_list
    fprintf('x0 = %.2f\n', x0);
    
    % Newton-Raphson
    [racine_n, iter_n] = newton_raphson(f, df, x0, tol, maxit);
    fprintf('  Newton       → %.2e   (%2d itérations)\n', racine_n, iter_n);
    
    % Méthode de la sécante
    [racine_s, iter_s] = secante(f, x0, x0+0.05, tol, maxit);
    fprintf('  Sécante      → %.2e   (%2d itérations)\n\n', racine_s, iter_s);
end

% -------------------------------------------------------------------------
% Newton-Raphson
% -------------------------------------------------------------------------
function [x, iter] = newton_raphson(f, df, x0, tol, maxit)
    x = x0;
    iter = 0;
    while iter < maxit
        fx  = f(x);
        dfx = df(x);
        if abs(dfx) < 1e-14
            fprintf('Dérivée proche de zéro → arrêt\n');
            break;
        end
        dx = fx / dfx;
        x = x - dx;
        iter = iter + 1;
        if abs(dx) < tol
            return;
        end
    end
end

% -------------------------------------------------------------------------
% Méthode de la sécante
% -------------------------------------------------------------------------
function [x, iter] = secante(f, x0, x1, tol, maxit)
    iter = 0;
    while iter < maxit
        fx0 = f(x0);
        fx1 = f(x1);
        if abs(fx1 - fx0) < 1e-14
            fprintf('Dénominateur proche de zéro → arrêt\n');
            x = x1; return;
        end
        x2 = x1 - fx1 * (x1 - x0) / (fx1 - fx0);
        if abs(x2 - x1) < tol
            x = x2; return;
        end
        x0 = x1;
        x1 = x2;
        iter = iter + 1;
    end
    x = x1;
end