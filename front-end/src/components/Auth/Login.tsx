
import { useState } from 'react';
import type { LoginCredentials } from '../../types/auth.types';
import { login as loginRequest } from '../../services/authService';
import { useAuth } from '../../hooks/useAuth';
import './style/Login.css';

function Login() {
    const { login } = useAuth();

    const [formData, setFormData] = useState<LoginCredentials>({
        email: '',
        password: ''
    });

    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError(null);
        setLoading(true);

        try {
            const user = await loginRequest(formData);

            login(user);

            setFormData({ email: '', password: '' });

        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('Une erreur est survenue');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            {/* Partie gauche */}
            <div className="login-brand">
                <div className="brand-content">

                    <div className="brand-logo">
                        <i className="bi bi-truck-front-fill"></i>
                        <span>FleetTrack<span className="logo-highlight">PRO</span></span>
                    </div>

                    <div className="brand-description">
                        <span className="brand-tag">GESTION INTELLIGENTE DU TRANSPORT</span>

                        <h1>
                            Gérez votre flotte.
                            <br />
                            <span>Optimisez vos trajets.</span>
                        </h1>

                        <p>
                            Une plateforme centralisée pour gérer vos camions,
                            remorques, chauffeurs et opérations de transport.
                        </p>
                    </div>

                    <div className="brand-features">
                        <div className="feature-item">
                            <i className="bi bi-truck"></i>
                            <span>Gestion de flotte</span>
                        </div>

                        <div className="feature-item">
                            <i className="bi bi-geo-alt"></i>
                            <span>Suivi des trajets</span>
                        </div>

                        <div className="feature-item">
                            <i className="bi bi-shield-check"></i>
                            <span>Accès sécurisé</span>
                        </div>
                    </div>

                    <div className="brand-footer">
                        © 2026 FleetTrackPRO. Tous droits réservés.
                    </div>
                </div>
            </div>

            {/* Partie droite */}
            <div className="login-form-section">

                <div className="login-card">

                    <div className="login-heading">
                        <span className="welcome-label">BIENVENUE</span>

                        <h2>Connexion</h2>

                        <p>
                            Connectez-vous à votre espace de gestion
                            pour continuer.
                        </p>
                    </div>

                    {error && (
                        <div className="alert alert-danger login-alert">
                            <i className="bi bi-exclamation-circle me-2"></i>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="mb-4">
                            <label htmlFor="email" className="form-label">
                                Adresse email
                            </label>

                            <div className="input-group login-input">
                                <span className="input-group-text">
                                    <i className="bi bi-envelope"></i>
                                </span>

                                <input
                                    type="email"
                                    className="form-control"
                                    id="email"
                                    name="email"
                                    placeholder="exemple@email.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="mb-4">
                            <label htmlFor="password" className="form-label">
                                Mot de passe
                            </label>

                            <div className="input-group login-input">
                                <span className="input-group-text">
                                    <i className="bi bi-lock"></i>
                                </span>

                                <input
                                    type="password"
                                    className="form-control"
                                    id="password"
                                    name="password"
                                    placeholder="Entrez votre mot de passe"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn login-button w-100"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="spinner-border spinner-border-sm me-2"></span>
                                    Connexion en cours...
                                </>
                            ) : (
                                <>
                                    Se connecter
                                    <i className="bi bi-arrow-right ms-2"></i>
                                </>
                            )}
                        </button>

                    </form>

                    <div className="login-security">
                        <i className="bi bi-shield-lock-fill"></i>
                        <span>Connexion sécurisée et protégée</span>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;
